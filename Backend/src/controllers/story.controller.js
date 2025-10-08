import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/AsyncHandler.js';
import { Story } from '../models/Story.models.js';


const createStory = asyncHandler(async (req, res) => {
  // Logic to create a new story
  const { title, description, character } = req.body;
  const owner = req.user?._id;

  if (!owner) {
    return res.status(401).json(new ApiError(401, 'Unauthorized: User not authenticated'));
  }

  if (!title || !description) {
    return res.status(400).json(new ApiError(false, 'Title and description are required'));
  }

  const newStory = new Story({
    title,
    description,
    ownerid: [{ owner: owner, character: character }],
    prompt: [],
    response: []
  });
  await newStory.save();
  res.status(201).json(new ApiResponse(true, newStory, 'Story created successfully'));
});

const getAllStories = asyncHandler(async (req, res) => {
  const owner = req.user?._id;
  if (!owner) {
    return res.status(401).json(new ApiError(false, 'Unauthorized: User not authenticated'));
  }

  const story = await Story.find({ "ownerid.owner": owner });
  res.status(200).json(new ApiResponse(true, story, 'Stories fetched successfully'));
})

const getcomplete = asyncHandler(async (req, res) => {

  const owner = req.user?._id;
  if (!owner) {
    return res.status(403).json(new ApiError(403, 'Login is require to do this functionality'));
  }

  const story = await Story.find({
    $and: [
      { "ownerid.owner": owner },
      { compelete: true }
    ]
  }).select('-ownerid -prompt -response -compelete');

  return res.status(200).json(new ApiResponse(200, story, 'Complete story fetch succesflly'))
})

// const getuncomplete = asyncHandler(async (req, res){

//   const owner = req.user?._id;
//   if (!owner) {
//     return res.status(403).json(new ApiError(403, 'Login is require to do this functionality'));
//   }

//   const story = await Story.find({
//     "ownerid.owner": owner,
//     compelete: false
//   }).select('-ownerid -prompt -response -compelete');


//   return res.status(200).json(new ApiResponse(200, story, 'Complete story fetch succesflly'))
// })

const addprompt = asyncHandler(async (req, res) => {
  const { story_name } = req.params;  // fix params
  const owner = req.user?._id;

  if (!owner) {
    return res.status(401).json(new ApiError(401, 'Unauthorized: User not authenticated'));
  }

  if (!story_name) {
    return res.status(400).json(new ApiError(401, 'Story name is required'));
  }

  // check story with matching name and owner
  const check = await Story.findOne({ name: story_name, "ownerid.owner": owner });
  if (!check) {
    return res.status(404).json(new ApiError(404, 'Story not found or owner not matched'));
  }

  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json(new ApiError(400, 'Prompt is required'));
  }

  // ✅ push correctly (schema expects "text")
  check.prompt.push({ text: prompt, user: owner });

  await check.save();

  res.status(200).json(new ApiResponse(200, check, 'Prompt added successfully'));
});


const addresponse = asyncHandler(async (req, res) => {
  const { story_name } = req.params;  // fix params
  const owner = req.user?._id;
})

const addowner = asyncHandler(async (req, res) => {
})


export { createStory, getAllStories, addprompt, addresponse, addowner ,getcomplete};



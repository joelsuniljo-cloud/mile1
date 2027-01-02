import { pricingEnabled } from './features.js';

export const offerings = [
 ['ai-video-ads','AI video ads','Give viewers a reason to pause in the first two seconds. We create paid social ads for brands testing a product, offer or new audience.','product-1','avatar-6','Which opening should we test?','Start with the same product demonstration and change the first shot. For LUME, a laptop call sets up the problem. A second cut could open on the roller touching skin. Keep the offer and audience fixed so the comparison means something.','ai-video-production-cost-india'],
 ['ai-product-videos','AI product videos','Show customers how a product fits into their day. We create demonstrations and ingredient-led videos for storefronts, launches and social campaigns.','product-2','product-1','How do you keep packaging accurate?','Send front, side and close-up photos with approved label artwork. We use them to check proportions, colour and lettering. For a label that must be exact, use the original pack shot in the final edit.','product-video-brief'],
 ['ai-ugc-videos','AI UGC videos','Creator-style scripts and AI presenters give D2C brands a way to demonstrate everyday products in short vertical videos.','avatar-1','avatar-6','Can a synthetic presenter give a testimonial?','We write a demonstration around verifiable product features. A personal experience needs an actual customer and their permission. Decide how to disclose the AI presenter before publishing.','ai-video-production-cost-india'],
 ['ai-explainer-videos','AI explainer videos','Turn a complex SaaS workflow into a clear product walkthrough for a landing page, sales demo or onboarding sequence.','saas-explainer','content-desk','What should we show in the demo?','Pick one job the viewer wants to finish. For Content Desk, the story starts with a website and ends with an approved calendar. Share a clean demo account recording with sample data for the steps in between.','choosing-an-ai-video-agency'],
 ['ai-film-production','AI film production','Our Bengaluru studio develops narrative shorts and brand films, from the first character sketch to the final sound mix.','plan-for-2027','ai-film','How do you keep characters consistent?','We establish reference frames for each character, wardrobe and setting. During the edit, we compare adjacent shots for changes in eyelines, lighting, props and movement.','plan-for-2027-continuity'],
 ['ai-commercials','AI commercials','Build a campaign around a memorable scene. We develop scripts, art direction and finished commercials for digital launches and brand campaigns.','product-1','product-4','How do we adapt a commercial for different screens?','Agree on horizontal and vertical framing before storyboarding. Keep the product, faces and any essential copy visible in both crops. Review each end card at phone size.','product-video-brief'],
 ['white-label-ai-video-production','White-label AI video production','For agencies managing several clients, Mile 1 can handle scripts, storyboards, production and edits while your team leads client communication.','ai-film','saas-explainer','How do approvals work with our agency?','Name one reviewer to consolidate client comments. Agree on branding, delivery formats, confidentiality and portfolio permissions before production. Review the script and sample frame before commissioning the full batch.','choosing-an-ai-video-agency']
]
export const articles = {
 'choosing-an-ai-video-agency':['How to choose an AI video agency','Use a short creative brief to compare proposals before commissioning a full campaign.',[
 ['Start with a single decision','Write down the action you want after the film ends. For a software demo, that could be booking a trial. For a skincare ad, it could be checking how the product works. Ask each agency to pitch the first three shots against that same goal.'],
 ['Ask to see a complete sequence','Watch the transition from a wide shot to a close-up. Does the actor still hold the product in the same hand? Is the label legible? In a dialogue scene, check whether the actors appear to look at each other.'],
 ['Compare the handoff','Ask for a written list of durations, aspect ratios, voice tracks and revision charges. Clarify which files you receive, who approves each stage and how you can use the finished film.']
 ]],
 'ai-video-production-cost-india':pricingEnabled ? ['How much does AI video production cost in India?','Estimate a monthly batch using Mile 1’s published rates and see how revisions affect the total.',[
 ['Price the running time','Mile 1 charges ₹50 per second for 720p, ₹75 for 1080p and ₹180 for 4K, with a 15-second minimum per video. Four 15-second ads at 720p cost ₹3,000 before revisions. These are our studio rates, not an industry average.'],
 ['Count revisions across the batch','One minor revision round is included per video, up to 10 seconds. AI scene regeneration costs ₹25 per affected second for 720p, ₹37 for 1080p and ₹90 for 4K, with a ₹250 minimum per request. The calculator shows the base production estimate, with regeneration costs calculated separately. Major concept or script changes are quoted separately. For mixed durations or resolutions, calculate each group separately and add the subtotals.'],
 ['Decide what you want to learn','For a hook test, keep the demonstration, offer and closing shot consistent. Change the opening scene in each version and label the exports by the idea being tested.']
 ]] : ['How much does AI video production cost in India?','Understand how creative complexity, deliverables and approvals affect your production budget.',[
 ['Scope the creative','Duration is only one factor. The number of scenes, character or product consistency, visual direction and animation complexity all influence the cost.'],
 ['Define deliverables and approvals','Share the required resolution, aspect ratios, number of edits and launch date. Agree on the script, reference visuals, revision scope and final formats before production.'],
 ['Plan for a campaign','If you need multiple creative variations, agree on the common assets and messaging. Request a tailored quote based on the complete production brief.']
 ]],
 'plan-for-2027-continuity':['How Plan for 2027 connects two worlds','A closer look at Arjun’s sofa, Riya’s arrival and the small gestures that connect the scenes.',[
 ['Establish the room','The wide sofa shot places Arjun beside his AI companions. The popcorn bowl, his hoodie and the warm lamp help us recognise the room when the camera moves closer.'],
 ['Change the focus','Riya arrives with flowers. The film moves from the group on the sofa to faces framed by the doorway. A reaction held for a moment gives the viewer time to read the change in mood.'],
 ['Check the cut without sound','Watch the exchange on mute. Follow the direction of each glance and look for the bowl again. A familiar object can link two scenes even when the cast and framing change.']
 ]],
 'product-video-brief':['How to brief a product video creator','A practical shot list for turning one product benefit into a short demonstration.',[
 ['Show the situation','In LUME, a laptop call gives the character a reason to reach for the skincare device. Write a comparable moment for your buyer. Where are they and what are they trying to do?'],
 ['Choose a proof shot','Show the action that makes the product understandable. For the roller, that means a close-up of the tip moving under the eye. Supply reference footage for any movement that needs to be precise.'],
 ['Review the final frame','Pause on the product and compare it with your approved artwork. Check the spelling, pack size and call to action. Then watch the full cut on a phone with the sound off.']
 ]]
}
export const notes = {
 'plan-for-2027':['Cinematic AI Short Film','For viewers making New Year plans, Arjun’s list becomes a conversation with his AI companions. The doorway scene with Riya brings the story back to a human choice.'],
 'ai-film':['AI Narrative Film','A rooftop conversation builds tension through the distance between the speakers. Warm string lights and a cool skyline tie the reverse angles together.'],
 'product-1':['AI Skincare Product Advertisement','A morning call gives the viewer a reason to care about the device. The edit moves from the laptop to an under-eye close-up so the application is visible.'],
 'product-2':['Herbal Product Advertising','For shoppers comparing ingredients, the challenge is keeping the explanation easy to follow. Line drawings set up the problem before textured close-ups introduce the ingredients.'],
 'saas-explainer':['AI SaaS Explainer Video','For a first-time user, too many interface details compete for attention. Motion graphics isolate each action so the viewer can follow the workflow.'],
 'avatar-1':['AI UGC Video Ad','A moving rickshaw gives the interview a familiar street setting. The tight vertical framing keeps the speaker visible as the background changes.'],
 'avatar-6':['AI Avatar Product Commercial','The presenter builds a pitch around a familiar plastic chair. Keeping the object in view helps the audience connect each line to the product.']
}

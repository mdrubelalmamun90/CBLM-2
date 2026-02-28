// Question Dataset from CBLM
const questions = [
    {
        question: "What is the primary meaning of 'inclusivity' in a learning environment?",
        options: [
            "Treating all learners exactly the same regardless of background",
            "Recognising, accommodating and meeting the learning needs of all your learners",
            "Creating separate classrooms for different types of learners",
            "Focusing instruction on the majority group for maximum Efficiency"
        ],
        answer: 1,
        explanation: "Inclusivity means acknowledging that learners have a range of individual needs and members of diverse communities."
    },
    {
        question: "Inclusivity requires acknowledging that learners are members of:",
        options: [
            "Competitive academic teams",
            "Homogeneous groups",
            "Diverse communities",
            "Strictly separated social classes"
        ],
        answer: 2,
        explanation: "The CBLM emphasizes that learners are individuals and members of diverse communities."
    },
    {
        question: "An inclusive learning environment 'fits' because it organizes teaching based on:",
        options: [
            "The trainer's personal preference",
            "The most cost-effective teaching methods",
            "The idea that everyone is an individual",
            "Standardized national averages only"
        ],
        answer: 2,
        explanation: "Inclusivity explores the idea that since everyone is an individual, we need an environment that 'fits' each person."
    },
    {
        question: "Which of the following is an attribute of an inclusive learning environment?",
        options: [
            "It values and respects difference",
            "It rewards only the highest-scoring individuals",
            "It discourages ongoing participation to save resources",
            "It focuses purely on technical skills, ignoring generic skills"
        ],
        answer: 0,
        explanation: "An inclusive environment specifically values and respects differences among all participants."
    },
    {
        question: "Inclusive environments provide opportunities to develop:",
        options: [
            "Only the skills required for the current job",
            "Your own and others' generic skills",
            "Individualistic competition above all else",
            "Resistance to institutional change"
        ],
        answer: 1,
        explanation: "The CBLM states inclusive environments provide opportunities to develop your own and others' generic skills."
    },
    {
        question: "How does fostering an inclusive culture help a training organization in a competitive market?",
        options: [
            "By reducing the number of trainers needed",
            "By providing better quality services to more learners and clients",
            "By eliminating the need for literacy support",
            "By focusing only on urban centers"
        ],
        answer: 1,
        explanation: "Inclusivity provides more learners and clients with better quality services in an increasingly competitive market."
    },
    {
        question: "A training organization meets its 'obligations' by practicing inclusivity. These obligations arise from:",
        options: [
            "International sports regulations",
            "Legislation and standards",
            "Informal social media trends",
            "Private agreements with local vendors"
        ],
        answer: 1,
        explanation: "Practicing inclusivity ensures the organization meets its obligations arising out of legislation and standards."
    },
    {
        question: "Which of these is explicitly listed as an individual difference to build on?",
        options: [
            "Preferred dietary habits",
            "Language, literacy and numeracy needs",
            "Favorite recreational activities",
            "Previous travel experience"
        ],
        answer: 1,
        explanation: "Language, literacy and numeracy needs are key individual differences identified in the CBLM."
    },
    {
        question: "Physical impairments that an inclusive trainer must acknowledge include:",
        options: [
            "Height and weight only",
            "Hearing, vision, voice or mobility",
            "Hair color and eye color",
            "Handwriting style only"
        ],
        answer: 1,
        explanation: "Physical impairments involving hearing, vision, voice or mobility are specifically mentioned."
    },
    {
        question: "Which medical conditions are cited as examples of individual differences?",
        options: [
            "Common cold and flu",
            "Arthritis and asthma",
            "Broken bones and sprains",
            "Memory loss only"
        ],
        answer: 1,
        explanation: "Medical conditions such as arthritis and asthma are used as examples in the text."
    },
    {
        question: "Clients with 'particular needs' include which of the following groups?",
        options: [
            "Women where under represented",
            "Rural and remote learners",
            "Youth at risk",
            "All of the above"
        ],
        answer: 3,
        explanation: "The CBLM lists women (where under represented), rural/remote learners, and youth at risk as clients with particular needs."
    },
    {
        question: "What is an important 'starting point' to being able to promote an inclusive learning environment?",
        options: [
            "Lowering all assessment standards",
            "Examining our own perceptions",
            "Increasing the number of instructors",
            "Changing the physical location of the school"
        ],
        answer: 1,
        explanation: "Examining our perceptions is an important starting point in being able to promote inclusivity."
    },
    {
        question: "Perceptions affect how we view something, such as a person with:",
        options: [
            "Schizophrenia",
            "A high IQ",
            "A large family",
            "A specific vocational trade"
        ],
        answer: 0,
        explanation: "The text uses a person with schizophrenia as an example of how perceptions affect our view of others."
    },
    {
        question: "To improve communication and professionalism, a trainer must continually:",
        options: [
            "Attend more technical workshops",
            "Examine and revise personal perceptions and attitudes about difference",
            "Memorize the names of all historical educators",
            "Strictly follow the same lesson plan for years"
        ],
        answer: 1,
        explanation: "Continual examination and revision of personal perceptions is required to improve professionalism in inclusivity."
    },
    {
        question: "What is the potential issue for a candidate with 'Low literacy or numeracy'?",
        options: [
            "Lack of physical mobility",
            "Difficulty with writing, reading, and calculating",
            "Excessive confidence",
            "Cultural insensitivity"
        ],
        answer: 1,
        explanation: "Potential issues include writing, reading, calculating, and confidence."
    },
    {
        question: "For candidates with disability, what 'method' can be used instead of standard writing?",
        options: [
            "Asking them to leave the session",
            "Using adaptive technology such as Braille",
            "Requiring them to bring their own teacher",
            "Ignoring the assessment result"
        ],
        answer: 1,
        explanation: "Adaptive technology like Braille or using an interpreter/scribe are recommended methods."
    },
    {
        question: "Candidates with ill health may experience which 'Potential issue'?",
        options: [
            "Heightened concentration",
            "Fatigue and effects of medication",
            "Improved memory",
            "Faster completion of tasks"
        ],
        answer: 1,
        explanation: "Ill health can lead to fatigue, lack of concentration, and effects of medication."
    },
    {
        question: "For older candidates, it is important to ensure which part of the instructions is NOT too small?",
        options: [
            "The title",
            "The font size",
            "The paper size",
            "The volume of the speaker"
        ],
        answer: 1,
        explanation: "Making sure font size is not too small is a specific adjustment for older candidates."
    },
    {
        question: "What is a recommended strategy for 'Indigenous candidates' to demonstrate competence?",
        options: [
            "Only written exams",
            "Demonstrating knowledge rather than talking about it",
            "Forcing them to use fixed technology",
            "Limiting their use of support persons"
        ],
        answer: 1,
        explanation: "Demonstrating knowledge rather than talking about it may be more culturally appropriate."
    },
    {
        question: "Which 'Potential issue' is associated with family responsibilities?",
        options: [
            "Lack of interest in training",
            "Requirements to care for family members",
            "Difficulty with numeracy",
            "Resistance to group work"
        ],
        answer: 1,
        explanation: "The requirement to care for family members is the primary potential issue listed."
    },
    {
        question: "In order to meet family responsibilities, what should a trainer ensure?",
        options: [
            "The assessment is always during school hours",
            "Timing and place of assessment does not clash with care responsibilities",
            "The learner brings their family to class",
            "The learner is given a different qualification"
        ],
        answer: 1,
        explanation: "Ensuring timing and place do not clash with care responsibilities is the key strategy."
    },
    {
        question: "Principles of inclusivity should be integrated into:",
        options: [
            "Only the enrollment process",
            "All of your work practices",
            "Only the final assessment",
            "Private discussions only"
        ],
        answer: 1,
        explanation: "The CBLM states you must integrate the principles that underpin inclusivity into ALL of your work practices."
    },
    {
        question: "The principle 'acknowledging current strengths and skills' serves as a basis for:",
        options: [
            "Ending the training early",
            "Further learning",
            "Ignoring the need for new skills",
            "Comparing learners to each other"
        ],
        answer: 1,
        explanation: "Current strengths and skills are the basis for further learning."
    },
    {
        question: "The principles of inclusivity closely resemble the principles of:",
        options: [
            "Childhood education",
            "Adult learning",
            "Military discipline",
            "Retail sales"
        ],
        answer: 1,
        explanation: "The principles of inclusivity closely resemble the principles of adult learning."
    },
    {
        question: "A learner-centred approach involves adults in all aspects of the learning process, including:",
        options: [
            "Just the grading phase",
            "Needs, abilities, styles, and experiences",
            "Only the physical layout",
            "Strictly the budget planning"
        ],
        answer: 1,
        explanation: "It incorporates their needs, abilities, learning styles, existing skills, and experiences."
    },
    {
        question: "What type of font and size is recommended for clear written material?",
        options: [
            "Fancy cursive font at 8 point",
            "Arial or Times New Roman of at least 11 point",
            "Bold impact font at 24 point",
            "Any font smaller than 9 point"
        ],
        answer: 1,
        explanation: "Arial or Times New Roman of at least 11 point is recommended for easy reading."
    },
    {
        question: "Choice in the learning process encourages learners to become:",
        options: [
            "Dependent and passive",
            "Independent and creative thinkers",
            "Hostile toward the trainer",
            "Uninterested in the content"
        ],
        answer: 1,
        explanation: "Offering choice encourages learners to take responsibility and become independent thinkers."
    },
    {
        question: "Experiential learning equates to:",
        options: [
            "Learning by reading only",
            "Learning by doing",
            "Learning by listening to lectures",
            "Learning by memorizing dates"
        ],
        answer: 1,
        explanation: "Adults learn best by doing (experiential and participative learning)."
    },
    {
        question: "Modelling involves adults observing, retaining and replicating skills from:",
        options: [
            "A textbook only",
            "An expert or role model",
            "A peer who has no experience",
            "A movie with no instruction"
        ],
        answer: 1,
        explanation: "Adults learn best when they can observe and replicate skills demonstrated by an expert."
    },
    {
        question: "Before delivering a session, what should you explain to learners?",
        options: [
            "Your personal history",
            "The learning outcomes and reasons for learning",
            "The cost of the equipment",
            "The weather forecast"
        ],
        answer: 1,
        explanation: "Adults need to know why they are learning something and its benefits before beginning."
    },
    {
        question: "Resistance to situations where others impose views is common because adults need to be:",
        options: [
            "Self-directing",
            "Instructed at every step",
            "Told what to think",
            "Ignored by the group"
        ],
        answer: 0,
        explanation: "Adults are used to being responsible for their decisions and need to be self-directing."
    },
    {
        question: "Kurt Lewin’s first stage of change (unfreezing) involves:",
        options: [
            "Standardizing new behaviors",
            "Motivating the learner to leave old behaviors",
            "The period of confusion",
            "Crystallizing the new mindset"
        ],
        answer: 1,
        explanation: "Unfreezing involves motivating the learner to unfreeze old behaviors by bypassing defense mechanisms."
    },
    {
        question: "Movement or change, the second stage, is often a period of:",
        options: [
            "Total clarity and comfort",
            "Confusion and transition",
            "Crystallization and habit",
            "Final assessment"
        ],
        answer: 1,
        explanation: "Movement/Change is a period of confusion as learners move to an unfamiliar state."
    },
    {
        question: "The third stage, freezing, is where the change is:",
        options: [
            "Discarded as a failure",
            "Made permanent",
            "Initiated for the first time",
            "Strictly avoided"
        ],
        answer: 1,
        explanation: "Freezing is where the new mindset crystallizes and behaviors become habitual."
    },
    {
        question: "Reasonable adjustments to assessment can include providing:",
        options: [
            "Personal support services like readers or scribes",
            "Free lunch for everyone",
            "The answer key beforehand",
            "A shorter duration for the entire course"
        ],
        answer: 0,
        explanation: "Support services like readers, interpreters, or scribes are examples of reasonable adjustments."
    },
    {
        question: "Physical environments should be adjusted according to:",
        options: [
            "The latest architectural trends",
            "The individual circumstances and needs of the client",
            "The trainer's home address",
            "A coin toss"
        ],
        answer: 1,
        explanation: "Adjustments should be made to meet the individual circumstances of the client."
    },
    {
        question: "Access generally refers to the ability of learners to:",
        options: [
            "Achieve the highest grade",
            "Enter training",
            "Exit the building",
            "Teach the course themselves"
        ],
        answer: 1,
        explanation: "Access refers to the ability to enter training (e.g., physical access, selection criteria)."
    },
    {
        question: "Equity generally refers to the capacity of learners to:",
        options: [
            "Pay for the course in cash",
            "Achieve results in training",
            "Arrive late every day",
            "Own the training facility"
        ],
        answer: 1,
        explanation: "Equity refers to the capacity of learners to achieve results (e.g., supportive environment, adjusted assessments)."
    },
    {
        question: "Inclusive materials 'include rather than exclude' by being responsive to:",
        options: [
            "The instructor's ego",
            "The diverse needs of all clients",
            "Only the needs of the fastest learners",
            "The budget constraints only"
        ],
        answer: 1,
        explanation: "Inclusive materials must respond to the diverse needs of all clients."
    },
    {
        question: "Verbal and body language should NOT suggest which of the following?",
        options: [
            "Fear or mistrust",
            "Understanding",
            "Encouragement",
            "Professionalism"
        ],
        answer: 0,
        explanation: "Language should not suggest fear, mistrust, or lack of understanding."
    },
    {
        question: "When providing info, adjusting your language is necessary to suit:",
        options: [
            "The height of the learners",
            "The requirements of learners and the learning environment",
            "Your own comfort level only",
            "The time of day"
        ],
        answer: 1,
        explanation: "Language should be adjusted to suit the requirements of learners and the learning environment."
    },
    {
        question: "As an inclusive trainer, you should assist learners to:",
        options: [
            "Do the work for you",
            "Paraphrase the advice/instructions provided",
            "Memorize the dictionary",
            "Work without any feedback"
        ],
        answer: 1,
        explanation: "Assisting learners to paraphrase advice ensures they have understood the information clearly."
    },
    {
        question: "Active listening skills include which of the following?",
        options: [
            "Looking out the window",
            "Retaining eye contact and nodding",
            "Interrupting frequently",
            "Checking your phone"
        ],
        answer: 1,
        explanation: "Retaining eye contact and nodding indicates agreement and understanding."
    },
    {
        question: "Modelling inclusiveness in work performance will encourage:",
        options: [
            "Competition",
            "Inclusive behaviour in others",
            "Confusion",
            "Isolation"
        ],
        answer: 1,
        explanation: "Modelling inclusiveness encourages colleagues and learners to behave inclusively."
    },
    {
        question: "Collaboratively establishing ground rules helps to establish:",
        options: [
            "A hierarchy of power",
            "A safe learning community",
            "An environment of fear",
            "Higher tuition fees"
        ],
        answer: 1,
        explanation: "Ground rules create a safe, supportive, and mutually respectful learning community."
    },
    {
        question: "Negotiated ground rules should include agreed consequences for:",
        options: [
            "Asking too many questions",
            "Breaching the ground rules",
            "Finishing work early",
            "Being too inclusive"
        ],
        answer: 1,
        explanation: "Ground rules should include agreed consequences for any breaches."
    },
    {
        question: "How can you refer back to ground rules if they are breached?",
        options: [
            "By memorizing them",
            "Recording them on a flip chart in a prominent position",
            "Keeping them in a locked drawer",
            "Mentioning them only once at the start"
        ],
        answer: 1,
        explanation: "Displaying them prominently allows for easy reference when they are breached."
    },
    {
        question: "Ground rules for 'Be confidential' ensure that:",
        options: [
            "Discussion remains within the learning environment",
            "No one learns anything new",
            "The trainer keeps the answers secret",
            "The school location is hidden"
        ],
        answer: 0,
        explanation: "Confidentiality ensures that open discussions stay within the safe space of the group."
    },
    {
        question: "A 'non-judgmental' ground rule encourages avoiding judging others by:",
        options: [
            "Their scores only",
            "Age, gender, sexuality, or religious practice",
            "Their attendance record",
            "The color of their notebook"
        ],
        answer: 1,
        explanation: "Non-judgmental behavior covers age, gender, sexuality, religious practice, culture, etc."
    },
    {
        question: "Encouraging ongoing learning is a way of:",
        options: [
            "Modeling inclusivity",
            "Saving time",
            "Increasing workloads",
            "Replacing assessment"
        ],
        answer: 0,
        explanation: "Encouraging ongoing learning is another way to model inclusivity and lifelong development."
    },
    {
        question: "Positive relationships and respect within a group can:",
        options: [
            "Hinder the learning process",
            "Make or break the learning process",
            "Have no effect",
            "Only benefit the trainer"
        ],
        answer: 1,
        explanation: "Group dynamics are critical; they can 'make or break' the effectiveness of learning."
    },
    {
        question: "Creating an effective learning environment is:",
        options: [
            "A static, one-time process",
            "Not a static process; it involves a proactive approach",
            "Only possible for small groups",
            "Determined solely by the building architecture"
        ],
        answer: 1,
        explanation: "It is a continually proactive approach by all participants."
    },
    {
        question: "An 'open style of communication' specifically promotes:",
        options: [
            "Faster speech",
            "An inclusive learning environment",
            "Confusion among learners",
            "Teacher-centred learning only"
        ],
        answer: 1,
        explanation: "Open communication is a key component of an inclusive environment."
    },
    {
        question: "Sharing ideas and building on learners' life experiences will:",
        options: [
            "Waste time",
            "Enhance inclusiveness",
            "Make learners feel exposed",
            "Decrease the quality of training"
        ],
        answer: 1,
        explanation: "Building on life experiences and sharing ideas enhances the inclusive nature of the group."
    },
    {
        question: "For a learner with low literacy, what is a potential issue regarding calculated tasks?",
        options: [
            "Difficulty with movement",
            "Difficulty with calculating",
            "Over-preparedness",
            "Hearing loss"
        ],
        answer: 1,
        explanation: "Low numeracy specifically impacts the ability to calculate and solve math-related problems."
    },
    {
        question: "If a candidate has a disability affecting speech, how should you adjust?",
        options: [
            "Ignore their input",
            "Use predetermined questions or an interpreter",
            "Force them to speak louder",
            "Skip the oral assessment"
        ],
        answer: 1,
        explanation: "Using interpreters or assistive technology are valid ways to accommodate speech disabilities."
    },
    {
        question: "A candidate with movement-related disability may need assessment of tasks on:",
        options: [
            "The same standard equipment as everyone",
            "Suitably adjusted equipment or environment",
            "Virtual reality only",
            "Higher ground"
        ],
        answer: 1,
        explanation: "Equipment or environment should be adjusted to allow for physical movement disabilities."
    },
    {
        question: "What is a potential issue for older candidates regarding technology?",
        options: [
            "Excessive technology skills",
            "Limited technology skills",
            "Lack of interest in any tools",
            "Superior hardware knowledge"
        ],
        answer: 1,
        explanation: "Older candidates may have limited experience or comfort with modern technology."
    },
    {
        question: "How does medication affect ill health candidates during training?",
        options: [
            "It gives them extra energy",
            "It may cause lack of concentration or fatigue",
            "It makes them learn faster",
            "It has no effect"
        ],
        answer: 1,
        explanation: "Effects of medication are a key consideration for candidates with ill health."
    },
    {
        question: "A strategy for candidates with ill health is using projects that can be:",
        options: [
            "Submitted all at once at the very end",
            "Submitted at various stages",
            "Completed in a single continuous session",
            "Ignored if they are too long"
        ],
        answer: 1,
        explanation: "Breaking projects into stages allows for flexibility around fatigue or health episodes."
    },
    {
        question: "In non-traditional trades, what is a potential issue for women?",
        options: [
            "High confidence",
            "The culture of the workplace",
            "Lack of technical ability",
            "Better equipment"
        ],
        answer: 1,
        explanation: "The culture of the workplace in non-traditional trades can be a barrier for women."
    },
    {
        question: "To ensure assessment tools are inclusive of gender, they should NOT be:",
        options: [
            "Competency-based",
            "Gender-specific in content",
            "Reviewed by peers",
            "Stored digitally"
        ],
        answer: 1,
        explanation: "Tools should be neutral and not biased toward or against any gender."
    },
    {
        question: "Indigenous candidates may prefer demonstrating knowledge rather than:",
        options: [
            "Listening",
            "Talking about knowledge",
            "Drawing",
            "Recording"
        ],
        answer: 1,
        explanation: "Culturally, demonstration may be more appropriate than oral explanation for some."
    },
    {
        question: "What can be used for instructions if a candidate has low levels of education and reading difficulty?",
        options: [
            "Graphics or diagrams",
            "Longer textbooks",
            "Small print footnotes",
            "Foreign language manuals"
        ],
        answer: 0,
        explanation: "Graphics and oral questioning are effective for candidates with low educational backgrounds."
    },
    {
        question: "Short assessment tasks are recommended for candidates with:",
        options: [
            "Extreme wealth",
            "Low levels of education",
            "Too much time",
            "High degrees of literacy"
        ],
        answer: 1,
        explanation: "Short tasks help build confidence and manage concentration for those with less educational experience."
    },
    {
        question: "What is an 'Important Point' when practicing inclusivity regarding attitudes?",
        options: [
            "Ignore your own feelings",
            "Continually examine personal perceptions and attitudes",
            "Adopt the attitudes of the learners entirely",
            "Avoid having any personal opinions"
        ],
        answer: 1,
        explanation: "Professionalism requires constant self-reflection on one's own biases."
    },
    {
        question: "The 'learner-centred approach' replaces which traditional model?",
        options: [
            "Standardized learning",
            "Teacher-centred approach",
            "Peer learning",
            "Vocational training"
        ],
        answer: 1,
        explanation: "It shifts the focus from the teacher directing to the learner being involved."
    },
    {
        question: "Why should adult learning be 'problem-centred' rather than 'content-centred'?",
        options: [
            "To make it harder",
            "To encourage independent and creative thinkers",
            "Because adults don't like facts",
            "To save money on textbooks"
        ],
        answer: 1,
        explanation: "Problem-solving in realistic scenarios connects learning to the real world and fosters independence."
    },
    {
        question: "When adults are involved intellectually and/or emotionally, they learn:",
        options: [
            "Slower",
            "Best",
            "The same",
            "Nothing at all"
        ],
        answer: 1,
        explanation: "Physical, intellectual, and emotional involvement leads to the best learning outcomes for adults."
    },
    {
        question: "Experiential learning allows adults to evaluate:",
        options: [
            "The trainer's performance only",
            "The extent of their own learning",
            "The school's budget",
            "Other learners' grades"
        ],
        answer: 1,
        explanation: "Adults initiate and evaluate their own learning through experience."
    },
    {
        question: "Role modelling is closely related to:",
        options: [
            "Dictation",
            "Mentoring and coaching",
            "Punishment",
            "Silence"
        ],
        answer: 1,
        explanation: "Watching an expert and imitating them is the basis of mentoring and role modelling."
    },
    {
        question: "Adults need to identify the 'meaning and relevance' of material to their:",
        options: [
            "Future grandchildren",
            "Own personal situation",
            "Trainer's hobbies",
            "Textbook's publication date"
        ],
        answer: 1,
        explanation: "Learning must feel relevant to the learner's life to be effective."
    },
    {
        question: "Adult life experiences are described as a:",
        options: [
            "Barrier to learning",
            "Rich resource for learning",
            "Waste of time",
            "Distraction"
        ],
        answer: 1,
        explanation: "Life experiences provide context and a foundation for new knowledge."
    },
    {
        question: "Adults resist situations where they feel:",
        options: [
            "Comfortable",
            "Others are imposing views or beliefs on them",
            "Challenged",
            "Supported"
        ],
        answer: 1,
        explanation: "Adults value their autonomy and right to choose what they believe."
    },
    {
        question: "Kurt Lewin saw change as a process with how many stages?",
        options: [
            "2",
            "3",
            "5",
            "10"
        ],
        answer: 1,
        explanation: "The stages are Unfreezing, Movement/Change, and Freezing."
    },
    {
        question: "To support 'unfreezing', a trainer must bypass the learner's:",
        options: [
            "Intelligence",
            "Defense mechanisms",
            "Memory",
            "Sight"
        ],
        answer: 1,
        explanation: "Dismantling old mindsets requires bypassing defense mechanisms."
    },
    {
        question: "During the 'movement' stage, the learner's state is:",
        options: [
            "Unfamiliar",
            "Comfortable",
            "Standardized",
            "Finalized"
        ],
        answer: 0,
        explanation: "Movement is the transition into an unfamiliar state of behavior."
    },
    {
        question: "The 'freezing' stage returns the learner's comfort level to:",
        options: [
            "Zero",
            "Normal",
            "Lower than before",
            "A point of confusion"
        ],
        answer: 1,
        explanation: "Freezing stabilizes the new behavior and brings back comfort."
    },
    {
        question: "Documented resources used to inform work strategies include:",
        options: [
            "National and institutional policies on access and equity",
            "Personal blogs of other trainers",
            "General news articles",
            "Fiction books on education"
        ],
        answer: 0,
        explanation: "National and institutional policies are key documented resources for inclusive practice."
    },
    {
        question: "Support persons should be included in the learning process where:",
        options: [
            "They have no relationship with the learner",
            "It is appropriate and agreed to by colleagues/clients",
            "The trainer decides without consulting anyone",
            "It is the cheapest option"
        ],
        answer: 1,
        explanation: "Inclusion of support persons must be appropriate and agreed upon by relevant parties."
    },
    {
        question: "Which of these is a support person mentioned in the CBLM?",
        options: [
            "Library personnel",
            "Technical support personnel",
            "Career counsellors",
            "All of the above"
        ],
        answer: 3,
        explanation: "The CBLM lists a wide range of support roles including library, technical, and counseling staff."
    },
    {
        question: "What is a common 'misconception' about inclusive practice?",
        options: [
            "That it involves encouraging and valuing difference",
            "That it simply involves attaching support to an individual",
            "That it meets legislation standards",
            "That it requires self-reflection"
        ],
        answer: 1,
        explanation: "Inclusive practice is more than just individual support; it's about valuing group difference."
    },
    {
        question: "Physical environment support needs should be incorporated where they are:",
        options: [
            "Practicable and approved by appropriate personnel",
            "Requested by the trainer's family",
            "The most expensive option",
            "Optional and unnoticed"
        ],
        answer: 0,
        explanation: "Modifications must be practicable and officially approved."
    },
    {
        question: "Modifications to the 'Layout of premises' is a form of:",
        options: [
            "Verbal adjustment",
            "Physical environment support",
            "Adult learning principle",
            "Change management"
        ],
        answer: 1,
        explanation: "Changing the physical layout is a key environmental support strategy."
    },
    {
        question: "Adapting 'Job Design' is an example of adjusting:",
        options: [
            "The policy register",
            "Physical environment support needs",
            "Ground rules",
            "Reflective practice"
        ],
        answer: 1,
        explanation: "Job design modifications are part of incorporating physical and practical support."
    },
    {
        question: "OHS laws impose a 'duty of care' on employers to provide:",
        options: [
            "A safe working environment",
            "Free transportation",
            "Luxury office furniture",
            "Unlimited vacation time"
        ],
        answer: 0,
        explanation: "The primary duty of care is ensure health and safety in the working/learning environment."
    },
    {
        question: "A trainer's duty of care includes protecting learners from actions of:",
        options: [
            "People outside the country",
            "Others within or attending the training organization",
            "Inanimate objects only",
            "Fictional characters"
        ],
        answer: 1,
        explanation: "Trainers are responsible for safety regarding interaction between all participants."
    },
    {
        question: "Monitoring and improving work practices involves:",
        options: [
            "Stopping all work to read books",
            "Identifying, modifying and improving practices to enhance inclusivity",
            "Increasing the number of strict rules",
            "Ignoring feedback from clients"
        ],
        answer: 1,
        explanation: "Continuous improvement is a core part of being an inclusive professional."
    },
    {
        question: "Reflective practice involves taking time to reflect on work on a:",
        options: [
            "One-time basis",
            "Regular basis",
            "Yearly basis only",
            "Never"
        ],
        answer: 1,
        explanation: "Reflection should be a regular habit to be effective."
    },
    {
        question: "Reviewing strategies and policies must form part of the organization's:",
        options: [
            "Social media feed",
            "Continuous improvement processes",
            "Marketing budget",
            "Holiday schedule"
        ],
        answer: 1,
        explanation: "Policy review is integral to the organization's quality and improvement cycle."
    },
    {
        question: "Changes to policies must be documented and reported to:",
        options: [
            "The newest learner",
            "Higher management",
            "Local news",
            "Waitstaff at the cafeteria"
        ],
        answer: 1,
        explanation: "Reporting to higher management ensures organizational alignment and approval."
    },
    {
        question: "The 'Continuous Improvement Register' should be discussed at all:",
        options: [
            "Staff meetings",
            "Coffee breaks",
            "Gym sessions",
            "Personal phone calls"
        ],
        answer: 0,
        explanation: "Staff meetings are the appropriate venue for discussing the improvement register."
    },
    {
        question: "What is the goal of an Inclusive Work Strategies Checklist?",
        options: [
            "To keep track of employee birthdays",
            "To list identified resources, support services, and OHS issues",
            "To record the daily weather",
            "To list every learner's home address"
        ],
        answer: 1,
        explanation: "The checklist acts as a roadmap for implementing and tracking inclusive strategies."
    },
    {
        question: "Verbal messages must be 'accurately interpreted' as part of:",
        options: [
            "Physical education",
            "Communication and interpersonal skills",
            "Financial planning",
            "Architecture"
        ],
        answer: 1,
        explanation: "Interpretation of messages is a core communication skill required for inclusivity."
    },
    {
        question: "Demonstrating 'tolerance' with all learners is a key part of:",
        options: [
            "Modelling inclusive behavior",
            "Increasing speed of delivery",
            "Ignoring poor behavior",
            "Reducing group interaction"
        ],
        answer: 0,
        explanation: "Tolerance and respect are fundamental to modelling an inclusive culture."
    },
    {
        question: "An inclusive trainer should 'encourage' the expression of:",
        options: [
            "Only the trainer's views",
            "Diverse views and opinions",
            "Vague and irrelevant ideas",
            "Hostility toward others"
        ],
        answer: 1,
        explanation: "Enabling diverse views ensures all participants feel valued and heard."
    },
    {
        question: "Two-way interaction is preferred over:",
        options: [
            "No interaction",
            "One-way interaction",
            "Group discussion",
            "Written feedback"
        ],
        answer: 1,
        explanation: "Two-way communication ensures dialogue and mutual understanding."
    },
    {
        question: "Why should you 'maintain humour' within the learning environment?",
        options: [
            "To distract learners from the content",
            "To build rapport and lighten the atmosphere organically",
            "To make fun of learners",
            "To show that the trainer is a professional comedian"
        ],
        answer: 1,
        explanation: "Appropriate humour can help build trust and a more relaxed learning culture."
    },
    {
        question: "Providing 'constructive and supportive feedback' helps to:",
        options: [
            "Discourage the learner",
            "Facilitate learning and growth",
            "End the session faster",
            "Identify the learner's weaknesses only"
        ],
        answer: 1,
        explanation: "Supportive feedback is essential for adult learners to stay motivated and improve."
    },
    {
        question: "Respecting the 'expertise and background' of learners acknowledges that:",
        options: [
            "They know nothing",
            "They bring valuable prior knowledge to the group",
            "The trainer is the only expert",
            "Training is unnecessary"
        ],
        answer: 1,
        explanation: "Adults bring a rich history of experience that should be leveraged in the learning process."
    },
    {
        question: "The ground rule 'Be open and honest' should be followed WITHOUT:",
        options: [
            "Talking at all",
            "Disclosing personal or private issues unnecessarily",
            "Using professional language",
            "Listening to others"
        ],
        answer: 1,
        explanation: "Honesty is encouraged, but boundaries regarding private issues should be respected."
    },
    {
        question: "Sensitivity avoids 'insensitive or careless remarks' about:",
        options: [
            "The color of the walls",
            "Age, gender, sexuality, or culture",
            "Technical definitions only",
            "The time of day"
        ],
        answer: 1,
        explanation: "Sensitivity focuses on protecting the dignity of all individuals' backgrounds."
    },
    {
        question: "Encouraging a 'learning culture' involves identifying effective work practices in accordance with:",
        options: [
            "The latest news reports",
            "The work and/or learning environment",
            "The trainer's favorite book",
            "The budget of a different company"
        ],
        answer: 1,
        explanation: "Practices must be tailored to the specific environment of the learners."
    },
    {
        question: "Self-assessment in the Review of Competency helps to:",
        options: [
            "Determine the final official grade",
            "Prepare for formal competency assessment",
            "Ignore the assessment criteria",
            "Replace the trainer's evaluation"
        ],
        answer: 1,
        explanation: "Self-assessment is a tool for personal preparation and readiness check."
    },
    {
        question: "Access is enhanced when selection criteria do NOT:",
        options: [
            "Exist at all",
            "Discriminate against learners",
            "Include literacy checks",
            "Mention the course title"
        ],
        answer: 1,
        explanation: "Non-discriminatory selection is a hallmark of an accessible organization."
    },
    {
        question: "Equity is enhanced by implementing policies on:",
        options: [
            "Strict uniforms",
            "Fee reduction",
            "Mandatory overtime",
            "Silence in hallways"
        ],
        answer: 1,
        explanation: "Fee reduction can remove financial barriers, promoting equitable capacity to achieve."
    },
    {
        question: "Adaptive technology examples include:",
        options: [
            "A standard pencil",
            "Screen readers or specialized hardware",
            "A normal whiteboard",
            "A standard office chair"
        ],
        answer: 1,
        explanation: "Adaptive tech specifically helps bridge the gap for those with physical or sensory needs."
    },
    {
        question: "Scheduling 'flexible assessment sessions' allows for:",
        options: [
            "The trainer to go on vacation",
            "Fatigue or administration of medication",
            "Lowering the difficulty",
            "Avoiding the assessment entirely"
        ],
        answer: 1,
        explanation: "Flexibility in timing supports learners with health or stamina-related needs."
    },
    {
        question: "A 'case worker' or 'personal carer' is an example of a:",
        options: [
            "Competitor",
            "Support person",
            "Director",
            "Random visitor"
        ],
        answer: 1,
        explanation: "Carers are vital participants in the support network for some inclusive learners."
    },
    {
        question: "Note takers and interpreters are part of:",
        options: [
            "Marketing services",
            "Specialist support services",
            "The finance department",
            "The janitorial staff"
        ],
        answer: 1,
        explanation: "These roles provide specific assistance to overcome sensory or academic barriers."
    },
    {
        question: "Developing a 'reflective practice' is a good way to:",
        options: [
            "Learn how to speak faster",
            "Increase awareness of inclusivity",
            "Save time on training",
            "Avoid talking to students"
        ],
        answer: 1,
        explanation: "Reflection builds trainer awareness and capacity for inclusive delivery."
    },
    {
        question: "Reviewing strategies should form part of the 'continuous improvement' of:",
        options: [
            "Work processes",
            "Personal appearance",
            "External news cycles",
            "The cafeteria menu"
        ],
        answer: 0,
        explanation: "Inclusivity review is a fundamental part of organizational work process improvement."
    },
    {
        question: "An inclusive trainer should 'show respect' for the:",
        options: [
            "Latest gadget",
            "Expertise and background of learners",
            "Trainer's own opinion only",
            "Size of the classroom"
        ],
        answer: 1,
        explanation: "Respecting learner background is key to fostering an inclusive culture."
    },
    {
        question: "Modeling 'inclusive behaviour' means you should be:",
        options: [
            "The only person allowed to talk",
            "A positive example for colleagues and learners",
            "Judgmental about differences",
            "Focused solely on the easiest learners"
        ],
        answer: 1,
        explanation: "Trainers set the tone for the entire group through their own behavior."
    },
    {
        question: "What should be used to establish trust with the learner group?",
        options: [
            "Strict punishment",
            "Interpersonal skills and consistency",
            "Keeping secrets from them",
            "A lack of communication"
        ],
        answer: 1,
        explanation: "Trust is built through professional interpersonal skills and inclusive behavior."
    },
    {
        question: "Building 'rapport' with learners is critical for:",
        options: [
            "Collecting higher fees",
            "Effective learning and communication",
            "Making the class shorter",
            "Reducing the number of assessments"
        ],
        answer: 1,
        explanation: "Rapport creates a connection that facilitates better educational outcomes."
    },
    {
        question: "The table of 'Reasonable Adjustments' provides a:",
        options: [
            "List of ways to exclude people",
            "Possible range of methods and tools to meet needs",
            "Set of reasons to quit training",
            "History of vocational training"
        ],
        answer: 1,
        explanation: "The table serves as a guide for trainers to accommodate specific learner needs."
    },
    {
        question: "A reflective practice can involve analyzing difficulties encountered by:",
        options: [
            "The trainer only",
            "The trainer, colleagues, and clients",
            "People in different industries",
            "The building maintenance staff"
        ],
        answer: 1,
        explanation: "Reflecting on interactions with all participants helps improve inclusive strategies."
    },
    {
        question: "Critically questioning your own work practices is a key step in:",
        options: [
            "Reflective practice",
            "Standard delivery",
            "Ignoring feedback",
            "Closing the session"
        ],
        answer: 0,
        explanation: "Self-questioning leads to identifying areas for improvement in inclusivity."
    },
    {
        question: "Holding discussions with colleagues and clients is a way to:",
        options: [
            "Waste training hours",
            "Reflect on work in a variety of ways",
            "Avoid doing the actual job",
            "Minimize group interaction"
        ],
        answer: 1,
        explanation: "Collaborative reflection provides different perspectives on inclusive practices."
    },
    {
        question: "It is 'imperative' that you regularly review strategies to support:",
        options: [
            "Higher tuition costs",
            "Inclusivity",
            "Trainer isolation",
            "Generic classroom rules only"
        ],
        answer: 1,
        explanation: "Regular review ensures that inclusivity strategies remain effective and current."
    },
    {
        question: "Why should proposed policy changes be documented and reported?",
        options: [
            "To keep them secret",
            "To ensure organizational alignment and management approval",
            "To fulfill a meaningless requirement",
            "To make the trainer look busy"
        ],
        answer: 1,
        explanation: "Proper reporting ensures changes are official and supported by the institution."
    },
    {
        question: "The 'Continuous Improvement Register' helps tracking changes in:",
        options: [
            "The lunch menu",
            "Strategies and policies to support inclusivity",
            "Individual student grades",
            "Trainer vacation days"
        ],
        answer: 1,
        explanation: "The register is a formal tool for managing institutional quality and inclusive growth."
    },
    {
        question: "Staff meetings are the venue for discussing the 'Register' to ensure:",
        options: [
            "Everyone is kept in the loop",
            "The meeting takes longer",
            "Only management knows about it",
            "Learners can be punished"
        ],
        answer: 0,
        explanation: "Discussing the register ensures all staff are participating in continuous improvement."
    },
    {
        question: "An 'Inclusive Work Strategies Checklist' includes identifying:",
        options: [
            "The color of the carpet",
            "Documented resources and support persons",
            "The trainer's favorite lunch",
            "The number of windows in the room"
        ],
        answer: 1,
        explanation: "The checklist ensures all identified support needs and resources are managed."
    },
    {
        question: "Developing an 'Inclusive Work Practices Review Plan' lists areas for:",
        options: [
            "Elimination",
            "Improvement and strategies to make them",
            "Ignoring",
            "Comparison with other trainers"
        ],
        answer: 1,
        explanation: "The plan identifies gaps and maps out concrete actions for improvement."
    },
    {
        question: "Rating yourself on 'Performance Criteria' in the Review of Competency is a:",
        options: [
            "Self-assessment rating",
            "Final exam",
            "Trainer evaluation of the student",
            "Legally binding document"
        ],
        answer: 0,
        explanation: "The Review of Competency is for the trainer's own information and guidance."
    },
    {
        question: "Criterion 1.4 focuses on sensitizing verbal and body language considering:",
        options: [
            "Cultural backgrounds and backgrounds only",
            "Physical and intellectual abilities only",
            "Both cultural backgrounds and physical/intellectual abilities",
            "Neither cultural nor physical abilities"
        ],
        answer: 2,
        explanation: "1.4 specifically mentions sensitizing language for culture and varying abilities."
    },
    {
        question: "Criterion 2.4 requires OSH issues to be addressed in accordance with:",
        options: [
            "Personal intuition",
            "Existing guidelines and procedures",
            "Informal suggestions",
            "The latest news reports"
        ],
        answer: 1,
        explanation: "OSH compliance must follow official institutional guidelines."
    },
    {
        question: "Criterion 3.2 states that conscious actions are taken to:",
        options: [
            "Accept the status quo",
            "Modify and improve in accordance with work practices",
            "Avoid any changes",
            "Focus only on legal cases"
        ],
        answer: 1,
        explanation: "Improvement requires active and conscious effort to change practices."
    },
    {
        question: "Criterion 3.3 focuses on regularly reviewing strategies for:",
        options: [
            "Continuous improvement of work processes",
            "Minimizing the number of learners",
            "Increasing the trainer's salary",
            "Avoiding documentation"
        ],
        answer: 0,
        explanation: "Regular review is a cornerstone of the continuous improvement cycle."
    },
    {
        question: "According to the CBLM, 'Learning' is an ongoing lifelong process at which level?",
        options: [
            "Individual and team level",
            "Organisational and societal level",
            "Both individual/team and organisational/societal levels",
            "None of the above"
        ],
        answer: 2,
        explanation: "Learning benefits everyone from the individual to the entire society."
    },
    {
        question: "Encouraging ongoing learning provides industry with a:",
        options: [
            "Competitive edge in a global market",
            "Reason to fire people",
            "Way to ignore generic skills",
            "Smaller workforce"
        ],
        answer: 0,
        explanation: "Lifelong learning ensures industry remains competitive through skilled participation."
    },
    {
        question: "The dynamics within the 'learning group' can:",
        options: [
            "Be ignored",
            "'Make or break' the learning process",
            "Only be controlled by the students",
            "Have no impact on results"
        ],
        answer: 1,
        explanation: "Group dynamics are a critical factor in successful educational delivery."
    },
    {
        question: "Fostering respect and relationships requires a:",
        options: [
            "Static approach",
            "Continually proactive approach by all participants",
            "One-time speech",
            "Strict set of punishments"
        ],
        answer: 1,
        explanation: "Creating an inclusive environment is an ongoing, active responsibility."
    },
    {
        question: "Design and facilitation of programs impact the:",
        options: [
            "Weather",
            "Learning environment's effectiveness",
            "Cost of the building",
            "Trainer's home life"
        ],
        answer: 1,
        explanation: "Program design is a tool for fostering positive group dynamics and inclusivity."
    },
    {
        question: "An 'open style of communication' is established by having:",
        options: [
            "No parameters",
            "Well defined parameters incorporating a culture of respect",
            "Only the trainer talking",
            "Secret conversations"
        ],
        answer: 1,
        explanation: "Respectful parameters are necessary for safe and open communication."
    },
    {
        question: "A 'flexible and negotiated approach' to facilitation promotes sensitivity to:",
        options: [
            "Culture, backgrounds and varying abilities",
            "Only the fastest learners",
            "The trainer's preferred speed",
            "The time of day only"
        ],
        answer: 0,
        explanation: "Negotiation ensures that the delivery matches the diverse needs of the group."
    },
    {
        question: "What is a key way to develop skills for sensitive verbal language?",
        options: [
            "Avoiding all learners",
            "Using a template to list and develop strategies for needed skills",
            "Reading a fiction book",
            "Ignoring the specification sheet"
        ],
        answer: 1,
        explanation: "Systematic skill development involves listing gaps and planning strategies."
    },
    {
        question: "The activity 'Different Perceptions' uses pictures to show how:",
        options: [
            "Everyone has identical views",
            "Perceptions vary between people based on background",
            "Pictures are more important than words",
            "Attractiveness is the only thing that matters"
        ],
        answer: 1,
        explanation: "Varying perceptions highlight the need for inclusivity and awareness of bias."
    },
    {
        question: "What are the effects of people having 'dissimilar perceptions'?",
        options: [
            "Total harmony always",
            "They can affect decisions and views of others",
            "Nothing at all",
            "They only affect the trainer"
        ],
        answer: 1,
        explanation: "Dissimilar perceptions can lead to different decisions and views of groups like those with disorders."
    },
    {
        question: "Do your perceptions affect your understanding of a person, object, or idea?",
        options: [
            "Never",
            "Yes, they fundamentally shape our understanding",
            "Only if you allow them to",
            "Only during assessment"
        ],
        answer: 1,
        explanation: "Perceptions are the filter through which we interpret all training and interaction."
    },
    {
        question: "The checklist for 'Inclusive Work Strategies' includes which column?",
        options: [
            "Favorite Foods",
            "Physical Environment Support Needs",
            "Monthly Budget",
            "Vacation Destinations"
        ],
        answer: 1,
        explanation: "The checklist captures practical needs like environment modifications."
    },
    {
        question: "Identifying 'support persons' like note takers is part of which activity?",
        options: [
            "Perception activity",
            "Inclusive work strategies checklist preparing",
            "Generic skill training",
            "Physical education"
        ],
        answer: 1,
        explanation: "Recognizing and listing support persons is a practical implementation strategy."
    },
    {
        question: "OSH issues associated with inclusivity must be addressed according to:",
        options: [
            "Social media suggestions",
            "Existing guidelines and procedures",
            "The learner's own rules",
            "Personal preference"
        ],
        answer: 1,
        explanation: "Compliance with existing OSH procedures is mandatory for a safe environment."
    },
    {
        question: "Conscious actions to modify practices are driven by:",
        options: [
            "Continuous improvement",
            "Luck",
            "Institutional stagnation",
            "A lack of data"
        ],
        answer: 0,
        explanation: "Improvement is the engine of high-quality inclusive training."
    },
    {
        question: "The Review of Competency is signed by the learner to indicate:",
        options: [
            "They have finished the course",
            "They feel ready for formal assessment",
            "They are quitting",
            "They agree with all the news"
        ],
        answer: 1,
        explanation: "The signature reflects the learner's self-verified readiness for evaluation."
    },
    {
        question: "What does '1.1 Individual differences are integrated with existing work practices' mean?",
        options: [
            "Ignoring differences to keep practices the same",
            "Acounting for and valuing difference within the learning culture",
            "Changing everything for one person only",
            "Forcing everyone to follow the trainer's background"
        ],
        answer: 1,
        explanation: "Integration means making difference part of the standard culture, not an exception."
    },
    {
        question: "Access and equity policies should be 'responsive' to:",
        options: [
            "The trainer's home location",
            "Diverse needs including age, gender, and disability",
            "Only the most expensive clients",
            "The institution's profit only"
        ],
        answer: 1,
        explanation: "Responsiveness to diversity is the core goal of access and equity policies."
    },
    {
        question: "What is an example of an 'access' improvement in venue?",
        options: [
            "Changing the wall color",
            "Improving physical access for mobility difficulties",
            "Adding a new bookshelf",
            "Locking the doors earlier"
        ],
        answer: 1,
        explanation: "Physical access is a fundamental component of institutional accessibility."
    },
    {
        question: "Equity is enhanced by which type of training materials?",
        options: [
            "Standardized and rigid",
            "Inclusive training materials",
            "Text-only without graphics",
            "Small print manuals"
        ],
        answer: 1,
        explanation: "Inclusive materials reflect and respect the diversity of learners."
    },
    {
        question: "Sensitivity to physical and intellectual abilities is part of which skill?",
        options: [
            "Verbal and body language",
            "Numeric calculation",
            "Building maintenance",
            "Cooking"
        ],
        answer: 0,
        explanation: "Language must be sensitized to avoid devaluing those with different abilities."
    },
    {
        question: "Effective communication 'facilitates' what process?",
        options: [
            "Learning",
            "Isolation",
            "Conflict",
            "Stagnation"
        ],
        answer: 0,
        explanation: "Clear communication is the bridge to successful learning sharing."
    },
    {
        question: "Modelling inclusive behaviour includes demonstrating:",
        options: [
            "Impatience",
            "Tolerance with all learners",
            "Judgmental actitudes",
            "Superiority"
        ],
        answer: 1,
        explanation: "Tolerance is a visible sign of inclusive professional behavior."
    },
    {
        question: "Ground rules should be established 'collaboratively' to ensure:",
        options: [
            "The trainer is in control",
            "Common understanding and ownership by learners",
            "The session is shorter",
            "No one can complain"
        ],
        answer: 1,
        explanation: "Collaboration builds commitment to the shared rules of the group."
    },
    {
        question: "Establishing rapport with learners is essential for a:",
        options: [
            "Supportive environment",
            "Hostile environment",
            "Rigid environment",
            "Disconnected environment"
        ],
        answer: 0,
        explanation: "Rapport is the foundation of a safe and supportive learning space."
    },
    {
        question: "The CBLM 'Promote Inclusive Learning' comprises which elements from the UoC?",
        options: [
            "1 to 3",
            "4 to 6",
            "1 only",
            "7 to 9"
        ],
        answer: 0,
        explanation: "The module specifically comprises elements 1 to 3 of the Unit of Competency."
    }
];

// App State
const LEVEL_SIZE = 30;
let currentUser = localStorage.getItem('cblm_user') || null;
let currentLevel = parseInt(localStorage.getItem(`cblm_level_${currentUser}`)) || 1;
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let levelQuestions = [];

// DOM Elements
const authScreen = document.getElementById('auth-screen');
const loginFormContainer = document.getElementById('login-form-container');
const signupFormContainer = document.getElementById('signup-form-container');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const currentIndexEl = document.getElementById('current-index');
const totalQuestionsEl = document.getElementById('total-questions');
const progressBar = document.getElementById('progress-bar');
const finalScoreEl = document.getElementById('final-score');
const statCorrectEl = document.getElementById('stat-correct');
const statTotalEl = document.getElementById('stat-total');
const currentLevelDisplay = document.getElementById('current-level-display');
const nextLevelBtn = document.getElementById('next-level-btn');
const skipLevelBtn = document.getElementById('skip-level-btn');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const signupUsernameInput = document.getElementById('signup-username');
const signupPasswordInput = document.getElementById('signup-password');
const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');

// Initialize
function init() {
    if (currentUser) {
        showStartScreen();
    } else {
        showAuthScreen();
    }

    loginBtn.addEventListener('click', handleLogin);
    signupBtn.addEventListener('click', handleSignup);
    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode('signup');
    });
    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode('login');
    });

    document.getElementById('start-btn').addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    document.getElementById('restart-btn').addEventListener('click', restartQuiz);
    nextLevelBtn.addEventListener('click', () => moveToLevel(currentLevel + 1));
    skipLevelBtn.addEventListener('click', () => moveToLevel(currentLevel + 1));
}

function showAuthScreen() {
    authScreen.classList.remove('hidden');
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    toggleAuthMode('login');
}

function toggleAuthMode(mode) {
    if (mode === 'signup') {
        loginFormContainer.classList.add('hidden');
        signupFormContainer.classList.remove('hidden');
    } else {
        loginFormContainer.classList.remove('hidden');
        signupFormContainer.classList.add('hidden');
    }
}

function showStartScreen() {
    authScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    updateLevelDisplay();
}

function getUsers() {
    return JSON.parse(localStorage.getItem('cblm_users')) || {};
}

function handleLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const users = getUsers();

    if (!username || !password) {
        alert("Please enter both username and password.");
        return;
    }

    if (users[username] && users[username].password === password) {
        currentUser = username;
        localStorage.setItem('cblm_user', currentUser);
        currentLevel = parseInt(localStorage.getItem(`cblm_level_${currentUser}`)) || 1;
        showStartScreen();
    } else {
        alert("Invalid username or password.");
    }
}

function handleSignup() {
    const username = signupUsernameInput.value.trim();
    const password = signupPasswordInput.value.trim();
    const users = getUsers();

    if (!username || !password) {
        alert("Please fill in all fields.");
        return;
    }

    if (users[username]) {
        alert("Username already exists. Please choose another.");
        return;
    }

    // Save user
    users[username] = { password: password };
    localStorage.setItem('cblm_users', JSON.stringify(users));

    // Auto-login
    currentUser = username;
    localStorage.setItem('cblm_user', currentUser);
    currentLevel = 1;
    showStartScreen();
}

function updateLevelDisplay() {
    currentLevelDisplay.textContent = String(currentLevel).padStart(2, '0');
}

function startQuiz() {
    // Filter questions for current level
    const startIdx = (currentLevel - 1) * LEVEL_SIZE;
    const endIdx = startIdx + LEVEL_SIZE;
    levelQuestions = questions.slice(startIdx, endIdx);

    // If no more questions, loop back or handle completion
    if (levelQuestions.length === 0) {
        currentLevel = 1;
        saveProgress();
        return startQuiz();
    }

    // Shuffle questions within the level
    levelQuestions.sort(() => Math.random() - 0.5);

    totalQuestionsEl.textContent = levelQuestions.length;
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    nextBtn.classList.add('hidden');
    nextBtn.disabled = true;

    const q = levelQuestions[currentQuestionIndex];
    currentIndexEl.textContent = String(currentQuestionIndex + 1).padStart(2, '0');
    questionText.textContent = q.question;

    // Update progress bar
    const progress = (currentQuestionIndex / levelQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;

    optionsContainer.innerHTML = '';
    q.options.forEach((option, index) => {
        const card = document.createElement('div');
        card.className = 'option-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`;

        const marker = document.createElement('div');
        marker.className = 'option-marker';
        marker.textContent = String.fromCharCode(65 + index); // A, B, C...

        const text = document.createElement('span');
        text.textContent = option;

        card.appendChild(marker);
        card.appendChild(text);

        card.addEventListener('click', () => selectOption(index, card));
        optionsContainer.appendChild(card);
    });
}

function selectOption(index, card) {
    if (answered) return;

    answered = true;
    const q = levelQuestions[currentQuestionIndex];
    const cards = optionsContainer.querySelectorAll('.option-card');

    if (index === q.answer) {
        score++;
        card.classList.add('correct');
    } else {
        card.classList.add('wrong');
        cards[q.answer].classList.add('correct');
    }

    // Disable all cards
    cards.forEach(c => c.style.cursor = 'default');

    nextBtn.classList.remove('hidden');
    nextBtn.disabled = false;

    if (currentQuestionIndex === levelQuestions.length - 1) {
        nextBtn.textContent = 'See Results';
    }
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < levelQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    progressBar.style.width = '100%';

    const percent = Math.round((score / levelQuestions.length) * 100);
    finalScoreEl.textContent = percent;
    statCorrectEl.textContent = score;
    statTotalEl.textContent = levelQuestions.length;

    const feedbackEl = document.getElementById('result-feedback');
    const hasNextLevel = (currentLevel * LEVEL_SIZE) < questions.length;

    if (percent >= 80) {
        feedbackEl.textContent = `Level ${currentLevel} Complete! Excellent work, ${currentUser}.`;
        if (hasNextLevel) {
            nextLevelBtn.classList.remove('hidden');
        }
    } else {
        feedbackEl.textContent = `You need 80% to unlock the next level, ${currentUser}. Keep practicing!`;
        nextLevelBtn.classList.add('hidden');
    }

    // Show skip button if there are more levels
    if (hasNextLevel) {
        skipLevelBtn.classList.remove('hidden');
    } else {
        skipLevelBtn.classList.add('hidden');
        feedbackEl.textContent = "Congratulations! You've completed all levels.";
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    nextBtn.textContent = 'Next Question';
    updateLevelDisplay();
}

function moveToLevel(level) {
    currentLevel = level;
    saveProgress();
    currentLevelDisplay.textContent = String(currentLevel).padStart(2, '0');
    restartQuiz();
}

function saveProgress() {
    localStorage.setItem(`cblm_level_${currentUser}`, currentLevel);
}

// Run init
init();

// export const getAllNotes = (req, res) => {
//     res.status(200).send("hello world!");
// };

export function getAllNotes(req, res) {
    res.status(200).send("hello world!");
};

export function createNote(req, res) {
    res.status(201).json({ message: "Note created"});
};

export function updateNote(req, res) {
    res.status(200).json({ message: "Note updated"});
};

export function deleteNote(req, res) {
    res.status(200).json({ message: "Note removed"});
};
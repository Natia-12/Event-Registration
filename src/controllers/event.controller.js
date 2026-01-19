// View all events
export const getAllEvents = (req, res) => {
  res.json({
    success: true,
    message: "List of all events"
  });
};

// View single event
export const getEventById = (req, res) => {
  const { id } = req.params;
  res.json({
    success: true,
    message: `Details of event with id ${id}`
  });
};

// Register user for event
export const registerForEvent = (req, res) => {
  const { userName, email, eventId } = req.body;

  res.json({
    success: true,
    message: "User registered successfully",
    data: { userName, email, eventId }
  });
};

// Cancel registration
export const cancelRegistration = (req, res) => {
  const { id } = req.params;
  res.json({
    success: true,
    message: `Registration ${id} cancelled`
  });
};

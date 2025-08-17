function IsValid(validator) {
  return (req, res, next) => {
    let { error } = validator.validate(req.body);
    if (error) {
      return res.json({ message: error.details[0].message });
    }
    next();
  };
}

module.exports = IsValid;

import React, { useState, useMemo, useRef } from 'react';
import PropTypes from 'prop-types';
import { Grid, Button } from '@mui/material';
import { useFormik } from 'formik';
import JoditEditor from 'jodit-react';

function AddTicet({ userId, ticetId, email, name }) {
  const [value, setValue] = useState('');
  const editor = useRef(null);

  const config = useMemo(() => ({
    readonly: false,
    toolbarAdaptive: false,
    toolbarSticky: false,
    showCharsCounter: false,
    showWordsCounter: false,
    showXPathInStatusbar: false,
    askBeforePasteHTML: false,
    askBeforePasteFromWord: false,
    defaultActionOnPaste: 'insert_only_text',
    buttons: ['bold', 'italic', 'underline', '|', 'ul', 'ol', '|', 'link'],
    placeholder: 'متن پاسخ را وارد کنید...',
  }), []);

  const formik = useFormik({
    initialValues: {
      userId,
      name,
      email,
      ticetId,
    },
    onSubmit: (values) => {
      const data = {
        ...values,
        content: value,
      };
      console.log('ارسال داده:', data);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <JoditEditor
            ref={editor}
            value={value}
            config={config}
            tabIndex={1}
            onBlur={(newContent) => setValue(newContent)}
          />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary">
            ارسال پاسخ
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}

AddTicet.propTypes = {
  name: PropTypes.string.isRequired,
  userId: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  ticetId: PropTypes.string.isRequired,
};

export default AddTicet;
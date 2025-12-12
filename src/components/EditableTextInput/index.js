import {Component} from 'react'
import {
  MainContainer,
  CardContainer,
  MainHeading,
  ContentContainer,
  Button,
  InputElement,
  ParagraphText,
} from './styledComponents'

class EditableTextInput extends Component {
  state = {inputText: '', isEditable: true}

  onClickActive = () => {
    this.setState(prev => ({isEditable: !prev.isEditable}))
  }

  onChangeTextInput = event => {
    this.setState({inputText: event.target.value})
  }

  render() {
    const {inputText, isEditable} = this.state
    const buttonText = isEditable ? 'Save' : 'Edit'

    return (
      <MainContainer>
        <CardContainer>
          <MainHeading>Editable Text Input</MainHeading>
          <ContentContainer>
            {isEditable ? (
              <InputElement
                onChange={this.onChangeTextInput}
                value={inputText}
              />
            ) : (
              <ParagraphText>{inputText}</ParagraphText>
            )}
            <Button type="button" onClick={this.onClickActive}>
              {buttonText}
            </Button>
          </ContentContainer>
        </CardContainer>
      </MainContainer>
    )
  }
}

export default EditableTextInput
